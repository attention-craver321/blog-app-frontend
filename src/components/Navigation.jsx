
import { Link, useNavigate } from "react-router-dom";
export { Link };

export function useNavigation() {
  const navigate = useNavigate();

  return { navigate };
}
