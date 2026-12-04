import Bundle from '../../../../android/os/Bundle';
import UserData from '../../../../android/service/autofill/UserData';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: string, param2: string);
    public build(): UserData;
    public setFieldClassificationAlgorithmForCategory(param0: string, param1: string, param2: Bundle): Builder;
    public setFieldClassificationAlgorithm(param0: string, param1: Bundle): Builder;
    public add(param0: string, param1: string): Builder;
}
