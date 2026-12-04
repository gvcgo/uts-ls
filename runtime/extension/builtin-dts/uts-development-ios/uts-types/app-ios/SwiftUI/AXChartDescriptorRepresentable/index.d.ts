import * as SwiftUI from 'SwiftUI';
import * as Accessibility from 'Accessibility';

export interface AXChartDescriptorRepresentable{
    /**
     * Create the 
 for this view, and return it.
     */
    makeChartDescriptor<AXChartDescriptorRepresentable>(): Accessibility.AXChartDescriptor;
    /**
     * Update the existing 
 for your view, based on changes
 
in your view or in the 
.
     * @paramLabel _
     */
    updateChartDescriptor<AXChartDescriptorRepresentable>(param1: Accessibility.AXChartDescriptor): void;
    /**
     * Update the existing 
 for your view, based on changes
 
in your view or in the 
.
     * @paramLabel _
     */
    updateChartDescriptor<AXChartDescriptorRepresentable>(param1: Accessibility.AXChartDescriptor): void;
}