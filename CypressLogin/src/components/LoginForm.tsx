import { Form, FormGroup, Input, Label, Button ,FormFeedback} from "reactstrap";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const formDataInit = {
    email: "",
    password: "",
    terms: "",
  };
    const errorDataInit = {
    email: true,
    password: true,
    terms: true,
  };


  const [formData, setFormData] = useState(formDataInit);
  const [errorData, setErrorData] = useState(errorDataInit);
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
     
      navigate("/login/success");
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
    setErrorData({...errorData,email:!validationValues.email,password:!validationValues.password,terms:!validationValues.terms})
  }, [formData]);

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label for="email">E-Mail:</Label>
          <Input
          data-cy="email-input"
            onChange={handleChange}
            type="email"
            id="email"
            name="email"
            value={formData.email}
            invalid={errorData.email}
            valid={!errorData.email}
          ></Input>
          <FormFeedback data-cy="error" invalid>***@***.*** Please use this format for your mail address within the length of 7-15 characters</FormFeedback>
        </FormGroup>

        <FormGroup>
          <Label for="password">Password:</Label>
          <Input
          data-cy="password-input"
            onChange={handleChange}
            type="password"
            id="password"
            name="password"
            value={formData.password}
            invalid={errorData.password}
            valid={!errorData.password}
          ></Input>
                    <FormFeedback data-cy="error" invalid>Your password have to contains atleast 1 special character,1 number ,1 upper and 1 lower case</FormFeedback>
        </FormGroup>
        <FormGroup check>
          
          <Input
          data-cy="terms-checkbox"
            onChange={handleChange}
            type="checkbox"
            id="checkbox"
            name="terms"
            value={formData.terms}
            invalid={errorData.terms}
            valid={!errorData.terms}
            //checked={formData.terms}
          ></Input>
          <FormFeedback data-cy="error" invalid> <Label for="checkbox">You have to accept terms</Label></FormFeedback>
          <FormFeedback valid><Label for="checkbox">Terms:</Label></FormFeedback>
        </FormGroup>

        <Button data-cy="login-button" disabled={!isValid}>Login</Button>
      </Form>
    </>
  );
}
export default LoginForm;
