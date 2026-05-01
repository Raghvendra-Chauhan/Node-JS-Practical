Create a http server using only Node.js core modules(no XPathExpression, no npm packages). 
the server must run on port 3000 and support the following routes:
. GET/updateuser append a new visitor entry with the current timestamp to visitors.log
. GET/savelog read and return the full content of visitors.log
. POST/ backup copy the contents of visitors.log into a new file called backup.log 
. get/clearlog clear the content of visitor.log 
. get/serverInfo Return system information in JSON Format


