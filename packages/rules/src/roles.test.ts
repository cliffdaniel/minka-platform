import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { withCurrentRoles } from './roles';

describe('withCurrentRoles', () => {
    it('renames the legacy runner role at any depth and keeps everything else', () => {
        const session = { accessToken: 't', user: { id: 'u1', role: 'runner', name: 'Ana' } };
        assert.deepEqual(withCurrentRoles(session), { accessToken: 't', user: { id: 'u1', role: 'athlete', name: 'Ana' } });
        assert.deepEqual(
            withCurrentRoles({ users: [{ role: 'runner' }, { role: 'organizer' }, { role: 'super_admin' }] }),
            { users: [{ role: 'athlete' }, { role: 'organizer' }, { role: 'super_admin' }] },
        );
    });

    it('only touches the role key and leaves other values alone', () => {
        assert.deepEqual(withCurrentRoles({ title: 'runner', tags: ['runner'], role: 'athlete' }), { title: 'runner', tags: ['runner'], role: 'athlete' });
        assert.equal(withCurrentRoles(undefined), undefined);
        assert.equal(withCurrentRoles('runner'), 'runner');
        assert.equal(withCurrentRoles(null), null);
    });
});
