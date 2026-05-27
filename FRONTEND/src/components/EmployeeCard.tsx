type EmployeeCardProps = {
  name: string;
  role: string;
  onDelete: () => void;
  onEdit: () => void;
};

function EmployeeCard(props: EmployeeCardProps) {
  return (
    <div className="employee-card">
      <h3>{props.name}</h3>
      <p>{props.role}</p>
      <button onClick={props.onDelete}>Delete</button>
      <button onClick={props.onEdit}>Edit</button>
    </div>
  );
}

export default EmployeeCard;
