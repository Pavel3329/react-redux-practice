import { connect } from "react-redux";
import { setFilter } from "../redux/actions";
import styles from "../styles/Filter.module.css";

function Filter({ filter, setFilter }) {
  return (
    <input
      className={styles.input}
      type="text"
      placeholder="Search users..."
      value={filter}
      onChange={(event) => setFilter(event.target.value)}
    />
  );
}

const mapStateToProps = (state) => ({
  filter: state.filter,
});

const mapDispatchToProps = {
  setFilter,
};

export default connect(mapStateToProps, mapDispatchToProps)(Filter);
