import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Success() {
    let navigate = useNavigate();
  useEffect(() => {    
    const timer=setTimeout(() => {
      navigate("/");
      
    }, 3000);
    return ()=>clearTimeout(timer)
  }, []);
  return (
    <>
    <div>
      You have been successfully logged in
      <br />
      you will be directed to the home page in a 3 seconds
      </div>
    </>
  );
}
export default Success;
