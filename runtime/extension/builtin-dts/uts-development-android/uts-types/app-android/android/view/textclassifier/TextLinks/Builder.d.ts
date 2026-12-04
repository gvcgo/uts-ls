import TextLinks from '../../../../android/view/textclassifier/TextLinks';
import Bundle from '../../../../android/os/Bundle';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public addLink(param0: number, param1: number, param2: Map<any, any>): Builder;
    public addLink(param0: number, param1: number, param2: Map<any, any>, param3: Bundle): Builder;
    public clearTextLinks(): Builder;
    public setExtras(param0: Bundle): Builder;
    public build(): TextLinks;
}
