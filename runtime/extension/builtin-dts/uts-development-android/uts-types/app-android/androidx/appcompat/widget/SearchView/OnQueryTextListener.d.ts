import Class from '../../../../java/lang/Class';
export default interface OnQueryTextListener {
    onQueryTextChange(param0: string): boolean;
    onQueryTextSubmit(param0: string): boolean;
}
