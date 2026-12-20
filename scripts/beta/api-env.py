"""Prints the beta API's env file: non-secret values from render.yaml, secrets from .env.beta.

Usage: python3 scripts/beta/api-env.py render.yaml .env.beta > api.env
It never prints a value to the terminal by itself: redirect its output to a file with mode 600.
Optional services whose keys are still empty are switched off so the API starts in production.
For one release a .env.beta that still uses the old MINKA_* names works too (docs/HANDOFF.md).
"""
import sys

import yaml

# API variable -> .env.beta key, when the names differ.
ALIASES = {
    'DATABASE_URL': 'BETA_DATABASE_URL',
    'RUNKAY_SITE_URL': 'BETA_WEB_URL',
    'RUNKAY_ADMIN_EMAIL': 'BETA_ADMIN_EMAIL',
}


def read_env(path):
    values = {}
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue
        key, value = line.split('=', 1)
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in '"\'':
            value = value[1:-1]
        values[key] = value
    return values


def legacy_key(key):
    """The name before the internal rename: RUNKAY_X -> MINKA_X."""
    return 'MINKA_' + key[len('RUNKAY_'):] if key.startswith('RUNKAY_') else key


def beta_value(beta, key):
    value = beta.get(key, '')
    if not value and beta.get(legacy_key(key)):
        sys.stderr.write(f'{legacy_key(key)} in .env.beta is deprecated: rename it to {key}.\n')
        value = beta[legacy_key(key)]
    return value


def main(render_path, env_path):
    beta = read_env(env_path)
    service = yaml.safe_load(open(render_path, encoding='utf-8'))['services'][0]
    out = {}
    for item in service['envVars']:
        key = item['key']
        value = beta_value(beta, ALIASES.get(key, key)) if item.get('sync') is False else str(item.get('value', ''))
        if value:
            out[key] = value
    # Without Rekognition keys, bibs are typed by hand (the API refuses to start otherwise).
    if not (out.get('REKOGNITION_ACCESS_KEY_ID') and out.get('REKOGNITION_SECRET_ACCESS_KEY')):
        out['RUNKAY_BIB_READER'] = 'none'
    sys.stdout.write(''.join(f'{key}={value}\n' for key, value in out.items()))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
