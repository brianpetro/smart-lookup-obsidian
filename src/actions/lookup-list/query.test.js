import test from 'node:test';
import assert from 'node:assert/strict';
import { lookup_list_query, tool } from './query.js';

test('lookup_list_query creates a Lookup List and returns transport-neutral results', async () => {
  const lookup_list = {
    key: '2026-07-28+alpha',
    data: {
      query: 'project alpha',
    },
    actions: {
      async lookup_list_get_results_query(params) {
        assert.deepEqual(params, {
          query: 'project alpha',
        });
        return [
          {
            item: {
              key: 'Notes/Alpha.md',
              collection_key: 'smart_sources',
            },
            score: 0.9,
          },
        ];
      },
    },
  };
  const collection = {
    new_item(params) {
      assert.deepEqual(params, {
        query: 'project alpha',
      });
      return lookup_list;
    },
  };

  assert.deepEqual(
    await lookup_list_query.call(collection, {
      query: 'project alpha',
    }),
    {
      ok: true,
      key: '2026-07-28+alpha',
      query: 'project alpha',
      total: 1,
      results: [
        {
          key: 'Notes/Alpha.md',
          collection_key: 'smart_sources',
          score: 0.9,
        },
      ],
    },
  );
});

test('lookup_list_query is not exposed as a second public tool', () => {
  assert.equal(tool, false);
});
