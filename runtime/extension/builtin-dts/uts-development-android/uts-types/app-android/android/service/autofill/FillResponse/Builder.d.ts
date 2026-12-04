import RemoteViews from '../../../../android/widget/RemoteViews';
import SaveInfo from '../../../../android/service/autofill/SaveInfo';
import Dataset from '../../../../android/service/autofill/Dataset';
import Bundle from '../../../../android/os/Bundle';
import UserData from '../../../../android/service/autofill/UserData';
import InlinePresentation from '../../../../android/service/autofill/InlinePresentation';
import IntentSender from '../../../../android/content/IntentSender';
import FillResponse from '../../../../android/service/autofill/FillResponse';
import Class from '../../../../java/lang/Class';
import AutofillId from '../../../../android/view/autofill/AutofillId';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): FillResponse;
    public setSaveInfo(param0: SaveInfo): Builder;
    public disableAutofill(param0: number): Builder;
    public setAuthentication(param0: AutofillId[], param1: IntentSender, param2: RemoteViews): Builder;
    public setPresentationCancelIds(param0: number[]): Builder;
    public setFooter(param0: RemoteViews): Builder;
    public setFlags(param0: number): Builder;
    public setClientState(param0: Bundle): Builder;
    public setHeader(param0: RemoteViews): Builder;
    public setFieldClassificationIds(param0: AutofillId[]): Builder;
    public addDataset(param0: Dataset): Builder;
    public setAuthentication(param0: AutofillId[], param1: IntentSender, param2: RemoteViews, param3: InlinePresentation, param4: InlinePresentation): Builder;
    public setUserData(param0: UserData): Builder;
    public setAuthentication(param0: AutofillId[], param1: IntentSender, param2: RemoteViews, param3: InlinePresentation): Builder;
    public setIgnoredIds(param0: AutofillId[]): Builder;
}
