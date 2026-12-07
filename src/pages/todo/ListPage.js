import ListComponent from "../../components/todo/ListComponent";

const ListPage = () => {
  return (
    <div className="w-full p-4 bg-white">
      <div className="text-3xl font-extrabold">Todo List Page Component</div>

      <ListComponent />
    </div>
  );
};

export default ListPage;
