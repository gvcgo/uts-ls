import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import Pattern from '../../../../java/util/regex/Pattern';
import AutofillId from '../../../../android/view/autofill/AutofillId';
import ImageTransformation from '../../../../android/service/autofill/ImageTransformation';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: AutofillId, param1: Pattern, param2: number);
    public constructor(param0: AutofillId, param1: Pattern, param2: number, param3: CharSequence);
    public addOption(param0: Pattern, param1: number, param2: CharSequence): Builder;
    public build(): ImageTransformation;
    public addOption(param0: Pattern, param1: number): Builder;
}
