declare module "framer" {
  import * as React from "react"
  export const ControlType: {
    ComponentInstance: "ComponentInstance"
    String: "String"
    Boolean: "Boolean"
    Number: "Number"
  }
  export const RenderTarget: {
    current(): string
    canvas: string
    preview: string
    thumbnail: string
    export: string
  }
  export function addPropertyControls(
    component: React.ComponentType<any>,
    controls: Record<string, any>
  ): void
}
