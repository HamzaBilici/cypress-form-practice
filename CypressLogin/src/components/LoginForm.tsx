import { Form, FormGroup, Input, Label, Button } from "reactstrap";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const formDataInit = {
    email: "",
    password: "",
    terms: "false",
  };
  const [formData, setFormData] = useState(formDataInit);
  const [isValid, setIsValid] = useState(false);
 let navigate = useNavigate();


  const handleChange = (eve: any) => {
    const { value, name, checked, type } = eve?.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };
  const handleSubmit = (eve: any) => {
    eve.preventDefault();
    console.log("submit");
    if (isValid) {
     
      navigate("/");
    }
  };
  useEffect(() => {
    console.clear();
    const validationValues = {
      email: false,
      password: false,
      terms: false,
    };

    const regexMail = /\S+@\S+\.\S+/;
    const regexPassword =
      /^(?=.*\d)(?=.*[a-z])(?=.*[^a-zA-Z0-9])(?!.*\s).{7,15}$/;

    validationValues.email = regexMail.test(formData.email);
    validationValues.password = regexPassword.test(formData.password);
    validationValues.terms = Boolean(formData.terms);
    setIsValid(
      Object.values(validationValues).reduce((acc,cur)=>acc&&cur,true)
    );
  }, [formData]);

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label for="email">E-Mail:</Label>
          <Input
            onChange={handleChange}
            type="email"
            id="email"
            name="email"
            value={formData.email}
          ></Input>
        </FormGroup>

        <FormGroup>
          <Label for="password">Password:</Label>
          <Input
            onChange={handleChange}
            type="password"
            id="password"
            name="password"
            value={formData.password}
          ></Input>
        </FormGroup>
        <FormGroup>
          <Label for="checkbox">Terms:</Label>
          <Input
            onChange={handleChange}
            type="checkbox"
            id="checkbox"
            name="terms"
            value={formData.terms}
            //checked={formData.terms}
          ></Input>
        </FormGroup>
        <Button disabled={!isValid}>Login</Button>
      </Form>
    </>
  );
}
export default LoginForm;
