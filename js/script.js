const namePattern = /^[a-zA-Z\s.'-]{2,}$/;

function formatMoney(amount) {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function _actionModal(action) {
    if (action === 'open') {
        $('#modal').css('display', 'flex');
    } else if (action === 'close') {
        $('#modal').css('display', 'none').fadeOut(200);
    }
}

function _loanRequest() {
    const fullName = $('#fullName').val();
    const loanAmount = parseFloat($('#loanAmount').val());
    const loanRate = parseFloat($('#loanRate').val());
    const loanDuration = parseInt($('#loanDuration').val());


    if (!fullName) {
        _actionAlert('Provide fullname to continue.');
        return;
    }

    if (!namePattern.test(fullName)) {
        _actionAlert('Full name contains invalid characters.');
        return;
    }

    if (!loanAmount) {
        _actionAlert('Provide loanAmount to continue.');
        return;
    }

    if (!Number(loanAmount) || loanAmount <= 0) {
        _actionAlert('Loan amount must be a valid number.');
        return;
    }

    if (loanAmount <= 5000 || loanAmount > 10000000) {
        _actionAlert('Loan amount must be between 5,000 and 10,000,000.');
        return;
    }

    if (!loanRate) {
        _actionAlert('Provide loanRate to continue.');
        return;
    }

    if (!Number(loanRate) || loanRate < 1 || loanRate > 100) {
        _actionAlert('Loan rate must be between 1% and 100%.');
        return;
    }

    const allowedDurations = [6, 12, 24];
    if (!allowedDurations.includes(loanDuration)) {
        _actionAlert('Select a valid loan duration: 6, 12, or 24 months.');
        return;
    }

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("loanAmount", loanAmount);
    formData.append("loanRate", loanRate);
    formData.append("loanDuration", loanDuration);

    $.ajax({
        type: "POST",
        url: endPoint + "/loanApp/loanRequest",
        data: formData,
        dataType: "json",
        contentType: false,
        cache: false,
        processData: false,
        headers: {
            apiKey: apiKey,
        },
        success: function (info) {
            const success = info.success;
            const message = info.message;
            if (success === true) {
                _actionAlert(message, true);
                _clear()

            } else {
                 _actionAlert(message, false);
            }
        },
        error: function (error) {
            _actionAlert('An error occurred while processing your request! Please Try Again', false);
        }
    });
}






function _fetchdetails() {
     $.ajax({
        type: "GET",
        url: endPoint + "/loanApp/fetchLoanRequest",
        dataType: "json",
        headers: {
            apiKey: apiKey,
        },
        success: function (info) {
            let text ="";

            if (info.success && Array.isArray(info.data) && info.data.length > 0){
                info.data.forEach((loan) =>{
                    text += `
                        <div class="loan-card" onclick="_fetchBreakdown('${loan.loanId}')">
                        <div class="loanIdANDname">
                            <p>${loan.loanId}</p>
                            <h3>${loan.fullName}</h3>
                        </div>

                        <div class="amountANDduration">
                            <p>₦ ${loan.loanAmount}</p>
                            <span>${loan.loanDuration} months</span>
                        </div>
                    </div>
                    `
                });
                $("#card").html(text);
            }else{
                _actionAlert(message,false);
                
            }},
        error: function(){
            const errorMsg =
            "An error occured while fetching loan details, try again later.";
            _actionAlert(errorMsg, false);
        },
        });
  
}



// To view loan breakdown
function _fetchBreakdown(loanId) {
  $.ajax({
    type: "GET",
    url: endPoint + "/loanApp/fetchLoanBreakdown?loanId=" + loanId,
    dataType: "json",
    headers: {
      apiKey: apiKey,
    },
    success: function (response) {
      const records = response.data;

      $("#loan").html("");

      if (!response.success || records.length === 0) {
        _actionAlert("No breakdown found for this loan.", false);
        return;
      }

      $("#loanId").text(response.loanId);
      $("#fullNameDisplay").text(response.fullName);
      $("#loanAmount").text(
        Number(response.loanAmount).toLocaleString("en-NG")
      );
      $("#totalMonthlyRepayment").text(
        Number(response.totalrepayment).toLocaleString("en-NG")
      );
      $("#loanDuration").text(response.loanDuration + " Months");
      $("#date").text(response.date);


      let sn = 1;
      let text = "";
      records.forEach((record) => {
        text += `

            <tr>
                <td>${record.month}</td>
                <td>₦${Number(record.principal).toLocaleString()}</td>
                <td>₦${Number(record.repayment).toLocaleString()}</td>
                <td>₦${Number(record.interestOnLoan).toLocaleString()}</td>
                <td>₦${Number(record.monthlyRepayment).toLocaleString()}</td>

            </tr>`;
      });
      $("#loan").append(text);
      _actionModal("open");
    },
    error: function () {
      _actionAlert(
        "Failed to fetch loan breakdown. Please try again later.",
        false
      );
    },
  });
}

function _clear() {
    $('#fullName, #loanAmount, #loanRate, #loanDuration').val('');
}