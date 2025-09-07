import React from "react";

const Title = ({title,subtitle,align, font}) => {
    return(
        <div className={`flex flex-col gap-4 mb-6 ${align === "left" && "md:items-start md:text-left"}`}>
            <h1 className={`text-4xl md:text-[40px] ${font || "font-playfair"} `}>
{title}
        </h1>

        <p>
{subtitle}  
        </p>
        </div>
    )
}
export default Title;