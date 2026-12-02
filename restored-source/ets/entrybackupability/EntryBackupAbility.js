/*
* class name:L&entry/src/main/ets/entrybackupability/EntryBackupAbility&;
* Source code created from a .abc file.
*/
import BackupExtensionAbility from "@ohos:application.BackupExtensionAbility";
import hilog from "@ohos:hilog";
let local_0_0 = 0;
export default class EntryBackupAbility extends BackupExtensionAbility {
  constructor(p0) {
    return super(...arguments);
  }
  async onBackup() {
    hilog.info(local_0_0, "testTag", "onBackup ok");
    await Promise.resolve();
    return undefined;
  }
  async onRestore(p0) {
    hilog.info(local_0_0, "testTag", "onRestore ok %{public}s", JSON.stringify(p0));
    await Promise.resolve();
    return undefined;
  }
}