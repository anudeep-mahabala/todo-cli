import fs from "fs";

function deleteFunction(todo) {
  fs.readFile("./todo.json", (err, element) => {
    try {
      if (err) {
        throw new Error("Something went wrong");
      } else {
        let data = JSON.parse(element);
        let dataModi = data.filter((item) => item.todo != todo);
        let dataJSON = JSON.stringify(dataModi);
        fs.writeFile("./todo.json", dataJSON, (err) => {
          if (err) {
            throw new Error(err);
          } else {
            console.log("Deleted Successfully");
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
  });
}
export { deleteFunction };
