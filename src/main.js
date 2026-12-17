import { SmartPlugin } from 'obsidian-smart-env';
import { smart_env_config } from '../smart_env.config.js';
import { SmartLookupSettingsTab } from './views/settings_tab.js';
import { LookupItemView } from './views/lookup_item_view.js';
import { ReleaseNotesView } from './views/release_notes_view.js';
import { sanitize_query } from './utils/lookup_query_utils.js';

export default class SmartLookupPlugin extends SmartPlugin {
  ReleaseNotesView = ReleaseNotesView;

  get smart_env_config() {
    if (!this._smart_env_config) {
      this._smart_env_config = smart_env_config;
    }
    return this._smart_env_config;
  }

  LookupSettingsTab = SmartLookupSettingsTab;

  get item_views() {
    return {
      LookupItemView,
      ReleaseNotesView: this.ReleaseNotesView,
    };
  }

  onload() {
    this.SmartEnv.create(this, this.smart_env_config);
    this.addSettingTab(new this.LookupSettingsTab(this.app, this, 'smart-lookup'));
    this.register_item_views({ skip_command_registration: true });
    this.register_ribbon_actions();
    this.app.workspace.onLayoutReady(this.initialize.bind(this));
  }

  onunload() {
    // console.log('Unloading Smart Lookup plugin');
    this._notices?.unload(); // The environment owns shared notices.
    this.env?.unload_main?.(this);
  }

  register_editor_menu() {
    this.registerEvent(this.app.workspace.on('editor-menu', (menu, editor) => {
      this.env.build_menu(
        'lookup:editor_menu',
        menu,
        /** @type {import('obsidian-smart-env').SmartEnv & import('jsbrains/smart-types').LookupEnvironment} */ (this.env).lookup_lists,
        {
          plugin: this,
          query: sanitize_query(editor.getSelection()),
        },
      );
    }));
  }

  async initialize() {
    // Wait for real activation before opening release notes in a temporary runtime.
    if (this.env?.plugin_states?.[this.manifest.id] === 'deferred') return;
    await this.SmartEnv.wait_for({ loaded: true });
    this.register_command_actions();
    this.register_editor_menu();
    await this.check_for_updates();
  }
}
