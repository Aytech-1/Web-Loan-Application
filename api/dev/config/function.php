<?php
class allClass
{
    function _getSequenceCount($conn, $counterId){
        $count=mysqli_fetch_array(mysqli_query($conn,"SELECT counterValue FROM counterTab WHERE counterId = '$counterId' FOR UPDATE"));
        $num=$count[0]+1;
        mysqli_query($conn,"UPDATE counterTab SET counterValue = '$num' WHERE counterId = '$counterId'")or die (mysqli_error($conn));
        if ($num<10){$no='00'.$num;}elseif($num>=10 && $num<100){$no='0'.$num;}else{$no=$num;}
        return '[{"no":"'.$no.'"}]';
    }

    function _getLoanRequestDetails($conn, $loanId){
        $query=mysqli_query($conn,"SELECT * FROM usertab WHERE loanId='$loanId'")or die (mysqli_error($conn));
        $fetchQuery=mysqli_fetch_array($query);
            $response = [
                "loanId" => $fetchQuery['loanId'],
                "fullName" => $fetchQuery['fullName'],
                "loanAmount" => $fetchQuery['loanAmount'],
                "loanDuration" => $fetchQuery['loanDuration'],
                "date" => $fetchQuery['createdTime'],
            ];
		return json_encode([$response]);
    }

    function _getLoanRepaymentDetails($conn, $loanId){
        $query=mysqli_query($conn,"SELECT SUM(monthlyRepayment) AS monthlyRepayment FROM loanrepaymentscheduletab WHERE loanId='$loanId'")or die (mysqli_error($conn));
        $fetchQuery=mysqli_fetch_array($query);
            $response = [
                "monthlyRepayment" => $fetchQuery['monthlyRepayment'],
            ];
		return json_encode([$response]);
    }


} //end of class
$callclass = new allClass();
?>