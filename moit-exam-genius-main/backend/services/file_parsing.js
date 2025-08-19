const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

exports.extractTextFromPDF = async (buffer) => {
  const data = await pdfParse(buffer);
  return data.text;
};

exports.extractTextFromDOCX = async (buffer) => {
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
};
