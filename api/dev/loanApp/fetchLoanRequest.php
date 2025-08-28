<?php require_once '../config/connection.php'; ?>
<?php if (!$checkBasicSecurity) {goto end;} ?>
<?php


$loanId = ($_GET['loanId']);
$searchKeywords = ($_GET['searchKeywords']);

$select = "SELECT * FROM userTab
            WHERE loanId LIKE '%$loanId%' 
            AND (fullName LIKE '%$searchKeywords%')
            ORDER BY fullName ASC";

$query = mysqli_query($conn, $select) or die(mysqli_error($conn));
$allRecordCount = mysqli_num_rows($query);

if ($allRecordCount == 0){
    $response = [
        'response' => '200',
        'success' => 'false',
        'message' => "No Record Found."
    ];
    goto end;
}

$response = [
    'response' => '200',
    'success' => 'true',
    'message' => "Loan request fetched successfully.",
    'allRecordCount' => $allRecordCount,
    'data' => array()
];

while($fetchQuery = mysqli_fetch_assoc($query)){
    $response['data'][] = $fetchQuery;
}

end:
echo json_encode($response);
?>