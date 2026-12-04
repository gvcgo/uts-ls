import RemoteViews from '../../../../android/widget/RemoteViews';
import RemoteCollectionItems from '../../../../android/widget/RemoteViews/RemoteCollectionItems';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): RemoteCollectionItems;
    public setViewTypeCount(param0: number): Builder;
    public addItem(param0: number, param1: RemoteViews): Builder;
    public setHasStableIds(param0: boolean): Builder;
}
