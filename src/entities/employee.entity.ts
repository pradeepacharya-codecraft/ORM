import { BaseEntity, type IBaseEntity } from "../core/base.entity.js";
import { Table } from "../core/table.decorator.js";
import { Column } from "../core/column.decorator.js";

export interface IEmployee extends IBaseEntity {
  name: string;
  position: string;
  department: string;
  salary: number;
}

@Table("employees")
export class Employee extends BaseEntity implements IEmployee {
  @Column("employee_name")
  name: string;

  @Column("emp_position")
  position: string;

  @Column("dept")
  department: string;

  @Column("salary")
  salary: number;

  constructor(employee: IEmployee) {
    super(employee);

    this.name = employee.name;
    this.position = employee.position;
    this.department = employee.department;
    this.salary = employee.salary;
  }
}
