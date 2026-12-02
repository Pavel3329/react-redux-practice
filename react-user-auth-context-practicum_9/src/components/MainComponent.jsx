import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import RegistrationForm from "./RegistrationForm";
import UserProfile from "./UserProfile";

function MainComponent() {
  const { isRegistered } = useContext(UserContext);

  return <main>{isRegistered ? <UserProfile /> : <RegistrationForm />}</main>;
}

export default MainComponent;

// Решает, какой экран показать
