import { SmartPlugin } from 'obsidian-smart-env';
import { smart_env_config } from '../smart_env.config.js';
import { SmartLookupSettingsTab } from './views/settings_tab.js';
import { LookupItemView } from './views/lookup_item_view.js';
import { ReleaseNotesView } from './views/release_notes_view.js';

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
    if (!this.is_registered) return;
    this.addSettingTab(new this.LookupSettingsTab(this.app, this, 'smart-lookup'));
    this.register_item_views({ skip_command_registration: true });
    this.initialize_on_layout_ready();
  }

  onunload() {
    // console.log('Unloading Smart Lookup plugin');
    this._notices?.unload(); // The environment owns shared notices.
    // Drop this fallback once all supported hosts attach cleanup in SmartEnv.create().
    this.env?.unload_main?.(this);
  }

  async initialize() {
    // Wait for real activation before opening release notes in a temporary runtime.
    if (this.env?.plugin_states?.[this.manifest.id] === 'deferred') return;
    await this.SmartEnv.wait_for({ loaded: true });
    if (!this.is_registered) return;
    await this.check_for_updates();
  }
}
