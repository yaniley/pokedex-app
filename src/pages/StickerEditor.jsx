import { useState, useRef } from "react";
import { Rnd } from "react-rnd";
import html2canvas from "html2canvas";

export default function StickerEditor({ pokemon }) {

  const [image, setImage] = useState(null);

  const [stickers, setStickers] = useState([]);

  const [selectedSticker, setSelectedSticker] = useState(null);

  const canvasRef = useRef(null);

  // Import Image

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setImage(URL.createObjectURL(file));

  };


  // Add Pokemon Sticker

  const addSticker = (p) => {

    const newSticker = {

      id: stickers.length + 1,

      name: p.name,

      image: p.sprites.front_default,

      x: 100,

      y: 100,

      size: 100

    };


    setStickers([
      ...stickers,
      newSticker
    ]);

  };

  // Delete Selected Sticker

  const deleteSticker = () => {
    
    if (!selectedSticker) return;

    setStickers(prev =>
        prev.filter(
        sticker =>
            sticker.id !== selectedSticker
        )
    );


    setSelectedSticker(null);

    };

  // Export Image

  const exportImage = async () => {

    if (!canvasRef.current) return;


    const canvas = await html2canvas(
        canvasRef.current,
        {
        useCORS: true,
        backgroundColor: null
    }
    );


    const link = document.createElement("a");

    link.download = "pokedex-sticker.png";

    link.href = canvas.toDataURL();


    link.click();

    };


  // Update Sticker Position

  const updatePosition = (id, x, y) => {

    setStickers(prev =>
      prev.map(sticker =>
        sticker.id === id
          ? {
              ...sticker,
              x,
              y
            }
          : sticker
      )
    );

  };


  // Update Sticker Size

  const updateSize = (id, size) => {

    setStickers(prev =>
      prev.map(sticker =>
        sticker.id === id
          ? {
              ...sticker,
              size
            }
          : sticker
      )
    );

  };


  return (

    <div>

      <h2
        style={{
          textAlign:"center",
          marginBottom:"15px"
        }}
      >
        Sticker Editor
      </h2>


      {/* TOOLBAR */}

      <div
        style={{
          display:"flex",
          justifyContent:"center",
          gap:"15px",
          marginBottom:"20px"
        }}
      >

        <label
          style={{
            padding:"10px 18px",
            background:"#1976d2",
            color:"white",
            borderRadius:"12px",
            cursor:"pointer",
            fontWeight:"bold"
          }}
        >

          Import Image

          <input

            type="file"

            accept="image/*"

            hidden

            onChange={handleImage}

          />

        </label>

        <button

            onClick={deleteSticker}

            style={{
                padding:"10px 18px",
                background:"#e53935",
                color:"white",
                border:"none",
                borderRadius:"12px",
                cursor:"pointer",
                fontWeight:"bold"
            }}

        >
            Delete Sticker
        </button>



        <button

            onClick={exportImage}

            style={{
                padding:"10px 18px",
                background:"#43a047",
                color:"white",
                border:"none",
                borderRadius:"12px",
                cursor:"pointer",
                fontWeight:"bold"
            }}

        >
            Export Image
        </button>


      </div>



      {/* MAIN AREA */}

      <div
        style={{
          display:"flex",
          gap:"20px"
        }}
      >



        {/* CANVAS */}

        <div

            ref={canvasRef}

            style={{
                width:"760px",
                height:"460px",
                background:"#f5f5f5",
                borderRadius:"20px",
                border:"3px dashed #bbb",
                position:"relative",
                overflow:"hidden"
            }}
        >


          {image && (

            <img

              src={image}

              alt="background"

              style={{
                width:"100%",
                height:"100%",
                objectFit:"contain",
                position:"absolute"
              }}

            />

          )}



          {
            stickers.map(sticker => (

              <Rnd

                key={sticker.id}

                size={{
                  width: sticker.size,
                  height: sticker.size
                }}

                position={{
                  x: sticker.x,
                  y: sticker.y
                }}

                bounds="parent"

                enableResizing={true}


                onDragStop={(e,d)=>{

                  updatePosition(
                    sticker.id,
                    d.x,
                    d.y
                  );

                }}


                onResizeStop={(e, direction, ref)=>{

                  updateSize(
                    sticker.id,
                    parseInt(ref.style.width)
                  );

                }}


                onClick={()=>setSelectedSticker(sticker.id)}

              >

                <img

                  src={sticker.image}

                  alt={sticker.name}

                  crossOrigin="anonymous"

                  style={{
                    width:"100%",
                    height:"100%",
                    cursor:"move",
                    display:"block",

                    border:
                      selectedSticker === sticker.id
                      ? "3px solid #1976d2"
                      : "none",

                    borderRadius:"10px"
                  }}

                />


              </Rnd>


            ))
          }


          {!image && (

            <div
              style={{
                height:"100%",
                display:"flex",
                justifyContent:"center",
                alignItems:"center"
              }}
            >

              Import an image to start

            </div>

          )}


        </div>




        {/* POKEMON LIST */}


        <div

          style={{
            width:"220px",
            height:"430px",
            background:"#efefef",
            borderRadius:"18px",
            padding:"15px",
            overflowY:"auto"
          }}

        >

          <h3>
            Pokémon
          </h3>


          {
            pokemon.map(p=>(

              <div

                key={p.id}

                onClick={()=>addSticker(p)}

                style={{
                  display:"flex",
                  alignItems:"center",
                  gap:"10px",
                  cursor:"pointer",
                  marginBottom:"10px",
                  padding:"5px",
                  borderRadius:"10px"
                }}

              >

                <img

                  src={p.sprites.front_default}

                  width="45"

                />


                <span
                  style={{
                    textTransform:"capitalize"
                  }}
                >

                  {p.name}

                </span>


              </div>

            ))
          }


        </div>


      </div>


    </div>

  );

}