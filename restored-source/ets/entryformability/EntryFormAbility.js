/*
* class name:L&entry/src/main/ets/entryformability/EntryFormAbility&;
* Source code created from a .abc file.
*/
import FormExtensionAbility from "@ohos:app.form.FormExtensionAbility";
import formBindingData from "@ohos:app.form.formBindingData";
import formInfo from "@ohos:app.form.formInfo";
export default class EntryFormAbility extends FormExtensionAbility {
  constructor(p0) {
    return super(...arguments);
  }
  onAddForm(p0) {
    return formBindingData.createFormBindingData("");
  }
  onCastToNormalForm(p0) {}
  onUpdateForm(p0) {}
  onFormEvent(p0, p1) {}
  onRemoveForm(p0) {}
  onAcquireFormState(p0) {
    return formInfo.FormState.READY;
  }
}