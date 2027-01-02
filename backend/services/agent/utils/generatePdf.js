import PDFDocument from "pdfkit";

const generatePdf = async (data) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
        size : "A4",
        margin : 50,
        info : {
            Author : "Kora",
            Title : data.title;
            Creator : "Kora"
        }
    });

    const chunks = [];

    doc.on("data",(chunk) => chunks.push(chunk));
    doc.on("end",()=>resolve(Buffer.concat(chunks)));
    doc.on("error",()=>reject);

    // title
    doc
      .fontSize(28)
      .text(data.title,{
        align : "center"
      })
      .fillColor("#111827")
      
      if(data.subtitle)
      {
        
      }

      //Subtitle
      doc
        .fontSize(12)
        .text(data.subtitle,{
          align : "center"
        })
        .fillColor("#6B7280")
    
  });
};
