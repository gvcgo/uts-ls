import FillResponse from '../../../android/service/autofill/FillResponse';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class FillCallback {
    public static class: Class<FillCallback>;
    public constructor();
    public onSuccess(param0: FillResponse): void;
    public onFailure(param0: CharSequence): void;
}
