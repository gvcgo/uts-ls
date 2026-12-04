import * as DeveloperToolsSupport from 'DeveloperToolsSupport';

/**
 * A function builder for generating arrays of library items without
 
requiring full array literal syntax.
 */
export class LibraryContentBuilder{
    /**
     * @paramLabel _
     */
    static buildBlock(param1: DeveloperToolsSupport.LibraryItem[][]): DeveloperToolsSupport.LibraryItem[];
    /**
     * @paramLabel _
     */
    static buildExpression(param1: DeveloperToolsSupport.LibraryItem): DeveloperToolsSupport.LibraryItem[];
    /**
     * @paramLabel _
     */
    static buildExpression(param1: DeveloperToolsSupport.LibraryItem[]): DeveloperToolsSupport.LibraryItem[];
}