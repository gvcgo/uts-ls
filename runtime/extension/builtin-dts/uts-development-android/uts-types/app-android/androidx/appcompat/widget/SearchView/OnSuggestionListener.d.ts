import Class from '../../../../java/lang/Class';
export default interface OnSuggestionListener {
    onSuggestionClick(param0: number): boolean;
    onSuggestionSelect(param0: number): boolean;
}
