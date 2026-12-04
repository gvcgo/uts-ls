import ListAdapter from '../../android/widget/ListAdapter';
import Class from '../../java/lang/Class';
export default interface WrapperListAdapter extends ListAdapter {
    getWrappedAdapter(): ListAdapter;
}
