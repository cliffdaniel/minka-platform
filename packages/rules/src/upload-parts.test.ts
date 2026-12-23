import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { PHOTO_MAX_BYTES } from './photos.js';
import { UPLOAD_PART_BYTES, uploadPartCount } from './upload-parts.js';

describe('uploads in parts', () => {
    it('splits a file in parts of at most 4 MB', () => {
        assert.equal(uploadPartCount(0), 1);
        assert.equal(uploadPartCount(UPLOAD_PART_BYTES), 1);
        assert.equal(uploadPartCount(UPLOAD_PART_BYTES + 1), 2);
        assert.equal(uploadPartCount(PHOTO_MAX_BYTES), 7);
    });
});
