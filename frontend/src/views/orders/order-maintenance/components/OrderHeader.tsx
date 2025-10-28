import { Card, CardBody, Col, FormControl, FormGroup, FormLabel, Row } from "react-bootstrap";
import Select from "react-select";
import { type CustomersType } from "../../../../types/customer";
import { Controller } from "react-hook-form";

type OrderHeaderProps = {
  customers: CustomersType[];
  control: any;
  handleSubmit: any;
  setValue: any;
};

const OrderHeader = (props: OrderHeaderProps) => {
  return (
    <Card>
      <CardBody>
        <Row>
          <Col xs={6}>
            <FormGroup className="mb-3">
              <FormLabel htmlFor="customer">
                Cliente <span className="text-danger">*</span>
              </FormLabel>
              <Controller
                name="customerId"
                control={props.control}
                render={({ field, fieldState }) => (
                  <>
                    <Select
                      className="react-select"
                      classNamePrefix="react-select"
                      placeholder="Selecciona un cliente"
                      options={props.customers.map((x) => ({
                        value: x.id,
                        label: x.fullName,
                      }))}
                      value={
                        field.value
                          ? {
                              value: field.value,
                              label:
                                props.customers.find((c) => c.id === field.value)
                                  ?.fullName ?? "",
                            }
                          : null
                      }
                      onChange={(option) => {
                        field.onChange(option?.value ?? "");
                      }}
                    />
                    {fieldState.error && (
                      <p className="text-danger">{fieldState.error.message}</p>
                    )}
                  </>
                )}
              />
            </FormGroup>
          </Col>

          <Col lg={6}>
            <FormGroup className="mb-3">
              <FormLabel htmlFor="total">
                Total <span className="text-danger">*</span>
              </FormLabel>
              <FormControl
                disabled
                type="number"
                id="total"
                {...props.control.register("total")}
              />
            </FormGroup>
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default OrderHeader;
