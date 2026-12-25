import { sanitize_query } from '../../utils/lookup_query_utils.js';

export const LOOKUP_SELECTION_COMMAND_ID = 'smart-lookup-selection';

/**
 * Open the Smart Lookup view.
 *
 * @this {object}
 * @param {import('jsbrains/smart-types').LookupComponentParams} [params={}]
 * @returns {boolean}
 */
export function lookup_open_view(params = {}) {
  const plugin = params.plugin;
  if (typeof plugin?.open_lookup_view !== 'function') return false;

  const query = sanitize_query(params.query);
  const event_source = params.event_source;
  const view_params = { ...params };
  delete view_params.plugin;
  delete view_params.query;
  delete view_params.event_source;

  plugin.open_lookup_view({
    ...view_params,
    ...(query ? { query } : {}),
    ...(query && event_source !== undefined
      ? { event_source }
      : {}),
  });
  return true;
}

/** @param {Pick<import('jsbrains/smart-types').LookupActionContext, 'plugin'|'editor'>} context */
function get_selection_params({ plugin, editor }) {
  return { plugin, query: sanitize_query(editor?.getSelection?.()) };
}

export const commands = {
  'smart-lookup-view': {
    before_load: true,
    name: 'Open: Lookup view',
    icon: 'smart-lookup',

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    register_when({ plugin }) {
      return plugin.manifest.id === 'smart-lookup';
    },

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    params({ plugin }) {
      return { plugin };
    },

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    get_scope({ env }) {
      return env.lookup_lists;
    },
  },

  [LOOKUP_SELECTION_COMMAND_ID]: {
    before_load: true,
    name: 'Search selection with Smart Lookup',
    icon: 'smart-lookup',
    context: 'editor',

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    register_when({ plugin }) {
      return plugin.manifest.id === 'smart-lookup';
    },

    params: get_selection_params,

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    get_scope({ env }) {
      return env.lookup_lists;
    },

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    when({ params }) {
      return Boolean(params.query);
    },
  },
};

const selection_command = commands[LOOKUP_SELECTION_COMMAND_ID];

export const menus = {
  'obsidian:link-menu': {
    title: 'Search link target with Smart Lookup',
    icon: 'smart-lookup',
    hotkey: '',
    get_scope: selection_command.get_scope,
    params({ plugin, native }) {
      const name = native.file ? '' : native.link_path.split('/').pop().replace(/\.md$/i, '');
      return { plugin, query: sanitize_query(name) };
    },
    when: selection_command.when,
  },
  'obsidian:editor-menu': {
    title: selection_command.name,
    icon: 'smart-lookup',
    get_scope: selection_command.get_scope,
    params({ plugin, native }) {
      return get_selection_params({ plugin, editor: native.editor });
    },
    when: selection_command.when,
  },
};

export const ribbon_icons = {
  lookup: {
    before_load: true,
    icon_name: 'smart-lookup',
    description: 'Smart Lookup: Open lookup view',

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    register_when({ plugin }) {
      return plugin.manifest.id === 'smart-lookup';
    },

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    params({ plugin }) {
      return { plugin };
    },

    /** @param {import('jsbrains/smart-types').LookupActionContext} context */
    get_scope({ env }) {
      return env.lookup_lists;
    },
  },
};
