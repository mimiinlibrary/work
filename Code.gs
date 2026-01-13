function doPost(e) {
  try {
    // 1. 요청 데이터 파싱
    var data = JSON.parse(e.postData.contents);
    var studentName = data.studentName;
    var fileName = data.fileName;
    var fileData = data.fileData; // base64 string

    // 2. Base64 디코딩
    var decodedData = Utilities.base64Decode(fileData.split(',')[1]);
    var blob = Utilities.newBlob(decodedData, data.mimeType, fileName);

    // 3. 구글 드라이브 폴더 가져오기 (사용자가 제공한 ID)
    var folderId = "1_dxbNtPbsKOBNz8J49_S1d7OM1WfvaEH"; 
    var folder = DriveApp.getFolderById(folderId);

    // 4. 파일 이름 변경 ([이름] 원본파일명)
    var newFileName = "[" + studentName + "] " + fileName;
    blob.setName(newFileName);

    // 5. 파일 저장
    var file = folder.createFile(blob);

    // 6. 성공 응답
    return ContentService.createTextOutput(JSON.stringify({
      "result": "success",
      "fileUrl": file.getUrl()
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // 7. 에러 응답
    return ContentService.createTextOutput(JSON.stringify({
      "result": "error",
      "error": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
