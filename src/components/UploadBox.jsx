import React from "react";
function UploadBox({setImage,setFileName}){
    const handleUpload=(e)=>{
        const file=e.target.files[0];
        if (file){
            setImage(URL.createObjectURL(file));
            setFileName(file.name);
        }
    };
    return(
        <div style={{ marginBottom:"20px"}}>
            <input
              type="file"
              accept="image/png, image/jpg,image/jpeg"
              onChange={handleUpload}
              />

        </div>
    );
}
export default UploadBox;