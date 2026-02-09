class rectDimensions{
  x: number =0;
  y: number =0;
  width: number =0;
  height: number =0;
}

class tableDimensions{
  table_num: number =0;
  x: number=0;
  y: number =0;
  radiusX: number =0;
  radiusY: number =0;
  maxPeople: number =0;
}

export class Layout{
  kitchen: rectDimensions = new rectDimensions();
  toilet: rectDimensions = new rectDimensions();
  tables: Array<tableDimensions> = new Array<tableDimensions>();

}

