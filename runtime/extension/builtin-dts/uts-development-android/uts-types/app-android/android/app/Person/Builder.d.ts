import CharSequence from '../../../java/lang/CharSequence';
import Person from '../../../android/app/Person';
import Class from '../../../java/lang/Class';
import Icon from '../../../android/graphics/drawable/Icon';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setName(param0: CharSequence): Builder;
    public setBot(param0: boolean): Builder;
    public setKey(param0: string): Builder;
    public setImportant(param0: boolean): Builder;
    public build(): Person;
    public setIcon(param0: Icon): Builder;
    public setUri(param0: string): Builder;
}
