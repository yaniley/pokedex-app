const {
  app,
  BrowserWindow,
  ipcMain,
  dialog
} = require("electron");

const path = require("path");


function createWindow(){

  const win = new BrowserWindow({

    width:1200,

    height:800,

    webPreferences:{

      nodeIntegration:false,

      contextIsolation:true,

      preload:path.join(
        __dirname,
        "preload.cjs"
      )

    }

  });


  win.loadURL(
    "http://localhost:5173"
  );

}


app.whenReady().then(()=>{

  createWindow();


});



// OPEN IMAGE DIALOG

ipcMain.handle(
  "open-image",
  async ()=>{


    const result =
      await dialog.showOpenDialog({

        properties:[
          "openFile"
        ],

        filters:[

          {
            name:"Images",

            extensions:[
              "jpg",
              "jpeg",
              "png",
              "webp"
            ]
          }

        ]

      });


    if(result.canceled){

      return null;

    }


    return result.filePaths[0];


  }
);