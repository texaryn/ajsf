import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { JsonSchemaFormService } from '@ajsf/core';


@Component({
    selector: 'flex-layout-root-widget',
    template: `
    @for (layoutNode of layout; track layoutNode; let i = $index) {
      <div
        [class.form-flex-item]="isFlexItem"
        [style.flex-grow]="getFlexAttribute(layoutNode, 'flex-grow')"
        [style.flex-shrink]="getFlexAttribute(layoutNode, 'flex-shrink')"
        [style.flex-basis]="getFlexBasis(layoutNode)"
        [style.align-self]="getAlignSelf(layoutNode)"
        [style.order]="getOrder(layoutNode)"
        [style.max-width]="getMaxWidth(layoutNode)"
        [style.margin-left]="getOffset(layoutNode)">
        @if (showWidget(layoutNode)) {
          <select-framework-widget
            [dataIndex]="layoutNode?.arrayItem ? (dataIndex || []).concat(i) : (dataIndex || [])"
            [layoutIndex]="(layoutIndex || []).concat(i)"
          [layoutNode]="layoutNode"></select-framework-widget>
        }
      </div>
    }`,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class FlexLayoutRootComponent {
  @Input() dataIndex: number[];
  @Input() layoutIndex: number[];
  @Input() layout: any[];
  @Input() isFlexItem = false;

  constructor(
    private readonly jsf: JsonSchemaFormService
  ) { }

  removeItem(item) {
    this.jsf.removeItem(item);
  }

  // These reproduce the CSS @angular/flex-layout's fx* directives compiled to,
  // including reading a bare number in fxFlex or fxFlexOffset as a percentage.
  private static readonly SELF_ALIGN = {
    start: 'flex-start', end: 'flex-end', center: 'center',
    baseline: 'baseline', stretch: 'stretch',
  };

  private static percentIfUnitless(value: any): string {
    if (value === undefined || value === null || value === '') { return null; }
    const text = `${value}`.trim();
    return /^\d+(\.\d+)?$/.test(text) ? `${text}%` : text;
  }

  getFlexBasis(node: any): string {
    return FlexLayoutRootComponent.percentIfUnitless(node?.options?.fxFlex) ||
      this.getFlexAttribute(node, 'flex-basis');
  }

  getMaxWidth(node: any): string {
    const fxFlex = FlexLayoutRootComponent.percentIfUnitless(node?.options?.fxFlex);
    return fxFlex?.endsWith('%') ? fxFlex : null;
  }

  getAlignSelf(node: any): string {
    const options = node?.options || {};
    return options['align-self'] ||
      FlexLayoutRootComponent.SELF_ALIGN[options.fxFlexAlign] || null;
  }

  getOrder(node: any): string {
    const options = node?.options || {};
    return options.order || options.fxFlexOrder || null;
  }

  getOffset(node: any): string {
    return FlexLayoutRootComponent.percentIfUnitless(node?.options?.fxFlexOffset);
  }

  // Set attributes for flexbox child
  // (container attributes are set in flex-layout-section.component)
  getFlexAttribute(node: any, attribute: string) {
    const index = ['flex-grow', 'flex-shrink', 'flex-basis'].indexOf(attribute);
    return (node.options?.flex || '').split(/\s+/)[index] ||
      node.options?.[attribute] || ['1', '1', 'auto'][index];
  }

  showWidget(layoutNode: any): boolean {
    return this.jsf.evaluateCondition(layoutNode, this.dataIndex);
  }
}
