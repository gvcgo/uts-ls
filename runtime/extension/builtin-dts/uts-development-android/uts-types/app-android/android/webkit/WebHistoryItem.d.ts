import Cloneable from '../../java/lang/Cloneable';
import Bitmap from '../../android/graphics/Bitmap';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class WebHistoryItem implements Cloneable {
    public static class: Class<WebHistoryItem>;
    public constructor();
    public getFavicon(): Bitmap;
    public getOriginalUrl(): string;
    protected clone(): Object;
    public getUrl(): string;
    protected clone(): WebHistoryItem;
    public getTitle(): string;
}
