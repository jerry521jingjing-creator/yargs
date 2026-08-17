import { describe, it } from 'mocha';
import { expect } from 'chai';
import yargs from '../index.mjs';

describe('Issue #2540: Hidden option revealed by implies', () => {
  it('should not reveal hidden option in implies error message', (done) => {
    yargs(['--remote-debugging-port'])
      .option('hidden-debug', {
        type: 'boolean',
        hidden: true,
      })
      .option('remote-debugging-port', {
        hidden: true,
      })
      .implies('remote-debugging-port', 'hidden-debug')
      .strict(true)
      .fail((msg) => {
        // The key assertion: hidden option name should NOT appear
        expect(msg).to.not.include('hidden-debug');
        // Should still indicate a dependency issue
        expect(msg).to.match(/Missing dependent|Implications failed/);
        return done();
      })
      .parse();
  });

  it('should still reveal non-hidden options in implies error', (done) => {
    yargs(['--trigger'])
      .option('visible-dep', {
        type: 'boolean',
      })
      .option('trigger', {})
      .implies('trigger', 'visible-dep')
      .strict(true)
      .fail((msg) => {
        // Non-hidden option SHOULD be revealed
        expect(msg).to.include('visible-dep');
        expect(msg).to.match(/Missing dependent|Implications failed/);
        return done();
      })
      .parse();
  });
});
