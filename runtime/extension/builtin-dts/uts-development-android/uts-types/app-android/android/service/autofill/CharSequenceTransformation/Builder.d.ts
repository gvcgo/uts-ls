import CharSequenceTransformation from '../../../../android/service/autofill/CharSequenceTransformation';
import Class from '../../../../java/lang/Class';
import Pattern from '../../../../java/util/regex/Pattern';
import AutofillId from '../../../../android/view/autofill/AutofillId';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: AutofillId, param1: Pattern, param2: string);
    public addField(param0: AutofillId, param1: Pattern, param2: string): Builder;
    public build(): CharSequenceTransformation;
}
