import * as ClassKit from 'ClassKit';

/**
 * An interface used to tell your ClassKit context provider app extension to update contexts.
 */
export interface CLSContextProvider<CLSContextProvider>{
    /**
     * Updates the descendants of the given context.
     * @paramLabel of
     * @paramLabel completion
     */
    updateDescendants<CLSContextProvider>(of: ClassKit.CLSContext, completion: (param0: (Error))=> void): void;
    /**
     * Updates the descendants of the given context.
     * @paramLabel of
     */
    updateDescendants<CLSContextProvider>(of: ClassKit.CLSContext): void;
}