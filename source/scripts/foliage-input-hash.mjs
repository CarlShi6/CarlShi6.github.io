import {createHash} from 'node:crypto';

export function foliageInputHash(path, bytes) {
  // Git may check out the growth model with CRLF on Windows. The source
  // fingerprint describes the same model on both Windows and Linux.
  const content = path.endsWith('.ts') ? bytes.toString('utf8').replaceAll('\r\n', '\n') : bytes;
  return createHash('sha256').update(content).digest('hex');
}
