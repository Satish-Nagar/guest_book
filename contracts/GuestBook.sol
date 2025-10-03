// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Guestbook {
    address public owner;

    struct Entry {
        address signer;
        string name;
        string message;
        uint timestamp;
    }

    Entry[] public entries;

    event NewEntry(address indexed signer, string name, string message, uint timestamp);

    constructor() {
        owner = msg.sender;
    }

    // Function 1: Sign the guestbook
    function signGuestbook(string calldata _name, string calldata _message) external {
        entries.push(Entry(msg.sender, _name, _message, block.timestamp));
        emit NewEntry(msg.sender, _name, _message, block.timestamp);
    }

    // Function 2: Get total number of entries
    function getTotalEntries() external view returns (uint) {
        return entries.length;
    }

    // (Optional): Get a specific entry by index
    function getEntry(uint index) external view returns (address, string memory, string memory, uint) {
        require(index < entries.length, "Index out of bounds");
        Entry memory e = entries[index];
        return (e.signer, e.name, e.message, e.timestamp);
    }
}