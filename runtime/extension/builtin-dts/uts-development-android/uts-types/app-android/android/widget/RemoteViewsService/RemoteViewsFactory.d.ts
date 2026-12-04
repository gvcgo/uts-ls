import RemoteViews from '../../../android/widget/RemoteViews';
import Class from '../../../java/lang/Class';
export default interface RemoteViewsFactory {
    onDestroy(): void;
    getLoadingView(): RemoteViews;
    onCreate(): void;
    onDataSetChanged(): void;
    getCount(): number;
    getViewTypeCount(): number;
    getItemId(param0: number): number;
    getViewAt(param0: number): RemoteViews;
    hasStableIds(): boolean;
}
