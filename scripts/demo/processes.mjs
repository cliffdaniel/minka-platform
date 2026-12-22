/** Processes of the athlete demo: running commands, waiting for services and stopping them. */
import { spawn, spawnSync } from 'node:child_process';
import { openSync } from 'node:fs';
import { createConnection } from 'node:net';
import { join } from 'node:path';

import { root, stateDir } from './config.mjs';

export const say = (line = '') => process.stdout.write(`${line}\n`);

export const fail = (message) => {
    process.stderr.write(`\n✖ ${message}\n`);
    stop(1);
};

export const portBusy = (port) =>
    new Promise((resolve) => {
        const socket = createConnection({ port, host: '127.0.0.1' });

        socket.once('connect', () => {
            socket.destroy();
            resolve(true);
        });

        socket.once('error', () => resolve(false));
    });

export const run = (command, commandArgs, options = {}) => {
    const result = spawnSync(command, commandArgs, { cwd: root, stdio: 'inherit', ...options });

    if (result.status !== 0) {
        fail(`Failed: ${command} ${commandArgs.join(' ')}`);
    }

    return result;
};

export const capture = (command, commandArgs, options = {}) =>
    spawnSync(command, commandArgs, { cwd: root, encoding: 'utf8', ...options });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const waitFor = async (label, check, seconds) => {
    const deadline = Date.now() + seconds * 1000;

    while (Date.now() < deadline) {
        if (await check()) {
            return;
        }

        await sleep(1000);
    }

    fail(`${label} did not respond within ${seconds} s. Check the logs in .demo/.`);
};

export const httpOk = (url) => async () => {
    try {
        const response = await fetch(url, { redirect: 'manual' });

        return response.status < 500;
    } catch {
        return false;
    }
};

const children = [];

/** Starts `command` in the background, with its output in `.demo/<label>.log`; returns the log path. */
export const launch = (label, [command, ...commandArgs], options) => {
    const log = join(stateDir, `${label}.log`);
    const out = openSync(log, 'a');

    const child = spawn(command, commandArgs, {
        ...options,
        stdio: ['ignore', out, out],
        detached: process.platform !== 'win32',
    });

    child.on('exit', (code) => {
        if (!stopping) {
            process.stderr.write(`\n✖ ${label} stopped (code ${code}). Check ${log}\n`);
            stop(1);
        }
    });

    children.push(child);

    return log;
};

let stopping = false;

export const stop = (code = 0) => {
    stopping = true;

    for (const child of children) {
        try {
            if (process.platform === 'win32') {
                child.kill();
            } else {
                process.kill(-child.pid, 'SIGTERM');
            }
        } catch {
            // It already finished.
        }
    }

    process.exit(code);
};
