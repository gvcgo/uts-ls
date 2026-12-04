import * as Swift from 'Swift';

export interface _AppendKeyPath{
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.AnyKeyPath>(path: Swift.AnyKeyPath): Swift.AnyKeyPath;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.PartialKeyPath<Root>, Root>(path: Swift.AnyKeyPath): Swift.PartialKeyPath<Root>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.PartialKeyPath<Root>, Root, AppendedRoot, AppendedValue>(path: Swift.KeyPath<AppendedRoot, AppendedValue>): Swift.KeyPath<Root, AppendedValue>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.PartialKeyPath<Root>, Root, AppendedRoot, AppendedValue>(path: Swift.ReferenceWritableKeyPath<AppendedRoot, AppendedValue>): Swift.ReferenceWritableKeyPath<Root, AppendedValue>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath, Root, Value, AppendedValue>(path: Swift.KeyPath<Value, AppendedValue>): Swift.KeyPath<Root, AppendedValue>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.KeyPath<Root, Root, Value, AppendedValue>(path: Swift.ReferenceWritableKeyPath<Value, AppendedValue>): Swift.ReferenceWritableKeyPath<Root, AppendedValue>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.WritableKeyPath<Root, Root, Value, AppendedValue>(path: Swift.WritableKeyPath<Value, AppendedValue>): Swift.WritableKeyPath<Root, AppendedValue>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.WritableKeyPath<Root, Root, Value, AppendedValue>(path: Swift.ReferenceWritableKeyPath<Value, AppendedValue>): Swift.ReferenceWritableKeyPath<Root, AppendedValue>;
    /**
     * @paramLabel path
     */
    appending<_AppendKeyPath = Swift.ReferenceWritableKeyPath<Root, Root, Value, AppendedValue>(path: Swift.WritableKeyPath<Value, AppendedValue>): Swift.ReferenceWritableKeyPath<Root, AppendedValue>;
}