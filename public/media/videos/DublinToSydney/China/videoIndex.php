<?php
$handle=opendir('.');
$pics=array();
$count=0;
//	read directory into pics array
while (($file = readdir($handle))!==false) {
	//	filter for jpg, gif or png files... 	
	if (substr($file,-4) == ".flv"){
	// 	you can apply other filters here...
		$pics[$count] = $file;
		$count++;
	//	don't forget to close the filter conditions here!
	}
}
closedir($handle); 

//	done reading, sort the filenames alphabetically, shade these lines if you want no sorting
sort($pics);
reset($pics);
for ($f=0;$f<=sizeof($pics)-1;$f++){
		//	Capitalize filename for display
		
		$name=ucfirst(substr($pics[$f],0,-4));
		echo "&status=ok";
		$newCount = $f + 1;
		echo "&pressCount=" . $newCount;
		echo "&body" . $f . "=" . $name;
		// if the pic is the selected one set selected status
		//if ($pic==$pics[$f]){echo "\t\t\t\t<option value=\"".$pics[$f]."\" selected>".$name."</option>\n";}
		//	or simply render another option
		//else{echo "\t\t\t\t<option value=\"".$pics[$f]."\">".$name."</option>\n";}
		}

/*
$query = "SELECT * FROM press ORDER BY ID DESC";
$result = @mysql_query($query);
if($result){
    $i = 0;
    echo "status=ok";
    while($cat = mysql_fetch_array($result)){
	    echo "&id" . $i . "=" . $cat["id"];
        echo "&title" . $i . "=" . $cat["title"];
		echo "&body" . $i . "=" . $cat["body"];
        $i++;
    }
    echo "&pressCount=" . $i;
}else{
    fail("There was an error getting the categories, please try again later.", mysql_error());
}
*/
?>