import Rect from '../../../android/graphics/Rect';
import List from '../../../java/util/List';
import Rational from '../../../android/util/Rational';
import Class from '../../../java/lang/Class';
import PictureInPictureParams from '../../../android/app/PictureInPictureParams';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setAutoEnterEnabled(param0: boolean): Builder;
    public setActions(param0: List<any>): Builder;
    public setSeamlessResizeEnabled(param0: boolean): Builder;
    public build(): PictureInPictureParams;
    public setAspectRatio(param0: Rational): Builder;
    public setSourceRectHint(param0: Rect): Builder;
}
