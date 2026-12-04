import * as DeveloperToolsSupport from 'DeveloperToolsSupport';

export namespace LibraryItem{
    /**
     * The kinds of library items that you can create.
     */
    export class Category{
        /**
         * A category for effects, like opacity and saturation modifiers.
         */
        static effect: DeveloperToolsSupport.LibraryItem.Category
        /**
         * A category for items that manage layout, like stack views and frame
 
modifiers.
         */
        static layout: DeveloperToolsSupport.LibraryItem.Category
        /**
         * A category for controls, like buttons and context menus.
         */
        static control: DeveloperToolsSupport.LibraryItem.Category
        /**
         * A general category.
         */
        static other: DeveloperToolsSupport.LibraryItem.Category
    }
}