<?php include "config/config.php"; ?>
<?php include "config/functions.php"; ?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">

<head>
    <title><?php echo $appName ?></title>
    <?php include "meta.php"; ?>
</head>

<body>
     <?php include "alert.php"; ?>
    <div class="body-div">
        <div class="body-div-in">
           <?php $callclass->_header();?>

            <div class="form-div">
                <div class="input-div">
                    <h2>Request For Loan</h2>
                    <div class="text_field_container" id="fullName_container" title="Field for Full Name">
                        <script>
                            textField({
                                id: 'fullName',
                                title: 'Enter Full Name Here'
                            });
                        </script> 
                    </div>
                    <div class="text_field_container" id="loanAmount_container" title="Field for Loan Amount">
                        <script>
                            textField({
                                id: 'loanAmount',
                                title: 'Enter Loan Amount Here'
                            });
                        </script> 
                    </div>
                    <div class="text_field_container" id="loanRate_container" title="Field for Loan Rate">
                        <script>
                            textField({
                                id: 'loanRate',
                                title: 'Enter Loan Rate Here'
                            });
                        </script> 
                    </div>
                    <div class="text_field_container" id="loanDuration_container" title="Select Loan Duration">
                        <script>
                            selectField({
                                id: 'loanDuration',
                                title: 'Select Duration'
                            });
                            _getSelectloanDuration('loanDuration');
                        </script>
                    </div>

                    <div class="button-div">
                        <button class="btn" onclick="_loanRequest();">Request For Loan <i class="bi-check"></i></button>
                        <button class="btn-clear" onclick="_clear();">clear</button>
                    </div>
                </div>
            </div>
        </div>

        <?php $callclass->_pagesImage();?>
    </div>
</body>