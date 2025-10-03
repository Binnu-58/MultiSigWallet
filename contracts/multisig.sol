// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MultiSigWallet {
    address[] public owners;
    uint256 public requiredConfirmations;
    
    struct Transaction {
        address to;
        uint256 value;
        bytes data;
        bool executed;
        uint256 confirmationCount;
    }
    
    mapping(uint256 => Transaction) public transactions;
    mapping(uint256 => mapping(address => bool)) public confirmations;
    uint256 public transactionCount;
    
    mapping(address => bool) public isOwner;
    
    event Deposit(address indexed sender, uint256 amount, uint256 balance);
    
    event TransactionSubmitted(
        uint256 indexed txId,
        address indexed submitter,
        address indexed to,
        uint256 value
    );
    
    event TransactionConfirmed(
        uint256 indexed txId,
        address indexed owner
    );
    
    event ConfirmationRevoked(
        uint256 indexed txId,
        address indexed owner
    );
    
    event TransactionExecuted(
        uint256 indexed txId,
        address indexed executor
    );
    
    modifier onlyOwner() {
        require(isOwner[msg.sender], "Not an owner");
        _;
    }
    
    modifier txExists(uint256 _txId) {
        require(_txId < transactionCount, "Transaction does not exist");
        _;
    }
    
    modifier notExecuted(uint256 _txId) {
        require(!transactions[_txId].executed, "Transaction already executed");
        _;
    }
    
    modifier notConfirmed(uint256 _txId) {
        require(!confirmations[_txId][msg.sender], "Transaction already confirmed");
        _;
    }
    
    constructor(address[] memory _owners, uint256 _requiredConfirmations) {
        require(_owners.length > 0, "Owners required");
        require(
            _requiredConfirmations > 0 && _requiredConfirmations <= _owners.length,
            "Invalid number of required confirmations"
        );
        
        for (uint256 i = 0; i < _owners.length; i++) {
            address owner = _owners[i];
            
            require(owner != address(0), "Invalid owner");
            require(!isOwner[owner], "Owner not unique");
            
            isOwner[owner] = true;
            owners.push(owner);
        }
        
        requiredConfirmations = _requiredConfirmations;
    }
    
    // Allow wallet to receive ETH
    receive() external payable {
        emit Deposit(msg.sender, msg.value, address(this).balance);
    }
    
    // Function 1: Submit a transaction for approval
    function submitTransaction(
        address _to,
        uint256 _value,
        bytes memory _data
    ) public onlyOwner returns (uint256) {
        require(_to != address(0), "Invalid recipient address");
        
        transactions[transactionCount] = Transaction({
            to: _to,
            value: _value,
            data: _data,
            executed: false,
            confirmationCount: 0
        });
        
        emit TransactionSubmitted(transactionCount, msg.sender, _to, _value);
        
        transactionCount++;
        return transactionCount - 1;
    }
    
    // Function 2: Confirm a transaction
    function confirmTransaction(uint256 _txId)
        public
        onlyOwner
        txExists(_txId)
        notExecuted(_txId)
        notConfirmed(_txId)
    {
        confirmations[_txId][msg.sender] = true;
        transactions[_txId].confirmationCount += 1;
        
        emit TransactionConfirmed(_txId, msg.sender);
    }
    
    // Execute transaction if enough confirmations
    function executeTransaction(uint256 _txId)
        public
        onlyOwner
        txExists(_txId)
        notExecuted(_txId)
    {
        Transaction storage transaction = transactions[_txId];
        
        require(
            transaction.confirmationCount >= requiredConfirmations,
            "Not enough confirmations"
        );
        
        transaction.executed = true;
        
        (bool success, ) = transaction.to.call{value: transaction.value}(transaction.data);
        require(success, "Transaction execution failed");
        
        emit TransactionExecuted(_txId, msg.sender);
    }
    
    // Revoke confirmation
    function revokeConfirmation(uint256 _txId)
        public
        onlyOwner
        txExists(_txId)
        notExecuted(_txId)
    {
        require(confirmations[_txId][msg.sender], "Transaction not confirmed");
        
        confirmations[_txId][msg.sender] = false;
        transactions[_txId].confirmationCount -= 1;
        
        emit ConfirmationRevoked(_txId, msg.sender);
    }
    
    // Get owners list
    function getOwners() public view returns (address[] memory) {
        return owners;
    }
    
    // Get transaction details
    function getTransaction(uint256 _txId)
        public
        view
        txExists(_txId)
        returns (
            address to,
            uint256 value,
            bytes memory data,
            bool executed,
            uint256 confirmationCount
        )
    {
        Transaction memory transaction = transactions[_txId];
        return (
            transaction.to,
            transaction.value,
            transaction.data,
            transaction.executed,
            transaction.confirmationCount
        );
    }
    
    // Check if transaction is confirmed by specific owner
    function isConfirmedBy(uint256 _txId, address _owner)
        public
        view
        txExists(_txId)
        returns (bool)
    {
        return confirmations[_txId][_owner];
    }
    
    // Get wallet balance
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
    
    // Get confirmation count for transaction
    function getConfirmationCount(uint256 _txId)
        public
        view
        txExists(_txId)
        returns (uint256)
    {
        return transactions[_txId].confirmationCount;
    }
    
    // Get all confirmations for a transaction
    function getConfirmations(uint256 _txId)
        public
        view
        txExists(_txId)
        returns (address[] memory)
    {
        address[] memory confirmedOwners = new address[](transactions[_txId].confirmationCount);
        uint256 count = 0;
        
        for (uint256 i = 0; i < owners.length; i++) {
            if (confirmations[_txId][owners[i]]) {
                confirmedOwners[count] = owners[i];
                count++;
            }
        }
        
        return confirmedOwners;
    }
}