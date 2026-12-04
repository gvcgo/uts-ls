export * from "./VisualizationMode"

import * as RealityKit from 'RealityKit';

export class ModelDebugOptionsComponent{
    visualizationMode: RealityKit.ModelDebugOptionsComponent.VisualizationMode
    /**
     * @paramLabel visualizationMode
     */
    constructor(visualizationMode: RealityKit.ModelDebugOptionsComponent.VisualizationMode);
}