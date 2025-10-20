import fs from "fs";

function updateFunction(todo, newtodo) {
  fs.readFile("./todo.json", (err, element) => {
    try {
      if (err) {
        throw new Error("Something went wrong");
      } else {
        let data = JSON.parse(element);
        for (let i = 0; i < data.length; i++) {
          if (data[i].todo == todo) {
            data[i].todo = newtodo;
          }
        }
        let dataJSON = JSON.stringify(data);
        fs.writeFile("./todo.json", dataJSON, (err) => {
          if (err) {
            throw new Error(err);
          } else {
            console.log("Modified Successfully");
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
  });
}
export { updateFunction };
